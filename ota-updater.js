(function () {
  'use strict';

  var VERSION_URL = 'https://github.com/NgThien52/nttstore/releases/download/latest/version.json';
  var DEFAULT_BUNDLE_URL = 'https://github.com/NgThien52/nttstore/releases/download/latest/web-bundle.zip';
  var STORAGE_KEY = 'ntt_ota_applied_version';
  var CHECK_COOLDOWN_MS = 60 * 1000;

  var isChecking = false;
  var lastCheckAt = 0;

  function getCapacitorUpdater() {
    if (!window.Capacitor || typeof window.Capacitor.isNativePlatform !== 'function') return null;
    if (!window.Capacitor.isNativePlatform()) return null;
    var plugins = window.Capacitor.Plugins;
    return plugins && plugins.CapacitorUpdater ? plugins.CapacitorUpdater : null;
  }

  async function fetchRemoteVersionInfo() {
    var cacheBustedUrl = VERSION_URL + '?t=' + Date.now();
    var capHttp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp;
    if (capHttp && typeof capHttp.get === 'function') {
      try {
        var res = await capHttp.get({
          url: cacheBustedUrl,
          headers: { 'Cache-Control': 'no-cache' }
        });
        if (res && res.status >= 200 && res.status < 300 && res.data) {
          return typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
        }
      } catch (e) {}
    }

    var resp = await fetch(cacheBustedUrl, { cache: 'no-store' });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    return await resp.json();
  }

  function isNewerVersion(remoteVer, localVer) {
    var r = String(remoteVer || '').trim();
    var l = String(localVer || '').trim();
    if (!r) return false;
    if (!l || l === 'builtin') return true;
    if (r === l) return false;
    var rNum = Number(r);
    var lNum = Number(l);
    if (!Number.isNaN(rNum) && !Number.isNaN(lNum)) {
      return rNum > lNum;
    }
    return r !== l;
  }

  async function checkAndApplyOtaUpdate(force) {
    var updater = getCapacitorUpdater();
    if (!updater) return;
    if (isChecking) return;

    var now = Date.now();
    if (!force && now - lastCheckAt < CHECK_COOLDOWN_MS) return;

    isChecking = true;
    lastCheckAt = now;

    try {
      var info = await fetchRemoteVersionInfo();
      if (!info || !info.version) return;

      var remoteVersion = String(info.version).trim();
      var bundleUrl = (info.url && String(info.url).trim()) || DEFAULT_BUNDLE_URL;

      var currentVersion = '';
      try {
        var cur = await updater.current();
        if (cur && cur.bundle && cur.bundle.version) {
          currentVersion = String(cur.bundle.version);
        }
      } catch (e) {}

      var savedVersion = '';
      try {
        savedVersion = localStorage.getItem(STORAGE_KEY) || '';
      } catch (e) {}

      var effectiveLocal = (currentVersion && currentVersion !== 'builtin') ? currentVersion : savedVersion;
      if (!isNewerVersion(remoteVersion, effectiveLocal)) return;

      var downloaded = await updater.download({
        url: bundleUrl,
        version: remoteVersion
      });

      if (downloaded && downloaded.id) {
        try {
          localStorage.setItem(STORAGE_KEY, remoteVersion);
        } catch (e) {}
        await updater.set({ id: downloaded.id });
      }
    } catch (e) {
      // Silent fail offline or when no release exists yet
    } finally {
      isChecking = false;
    }
  }

  function initOtaUpdater() {
    var updater = getCapacitorUpdater();
    if (!updater) return;

    try {
      updater.notifyAppReady();
    } catch (e) {}

    setTimeout(function () {
      checkAndApplyOtaUpdate(true);
    }, 1500);

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        checkAndApplyOtaUpdate(false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOtaUpdater);
  } else {
    initOtaUpdater();
  }
})();
