// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.

(function () {
  function getRepositoryUrl() {
    var host = window.location.hostname.toLowerCase();
    var segments = window.location.pathname.split('/').filter(Boolean);

    if (host === 'github.com' && segments.length >= 2) {
      return 'https://github.com/' + segments[0] + '/' + segments[1];
    }

    var pagesHost = host.match(/^([^.]+)\.github\.io$/);
    if (pagesHost) {
      var repository = segments[0] || pagesHost[1] + '.github.io';
      return 'https://github.com/' + pagesHost[1] + '/' + repository;
    }

    return null;
  }

  var repositoryUrl = getRepositoryUrl();
  var repositoryLinks = document.querySelectorAll('[data-repo-path], [data-codespaces-link]');

  if (!repositoryUrl) {
    repositoryLinks.forEach(function (link) {
      link.removeAttribute('href');
      link.title = 'Open this site through its GitHub Pages URL to resolve the repository link.';
    });
    return;
  }

  document.querySelectorAll('[data-repo-path]').forEach(function (link) {
    link.href = repositoryUrl + link.getAttribute('data-repo-path');
  });

  document.querySelectorAll('[data-codespaces-link]').forEach(function (link) {
    var path = repositoryUrl.replace('https://github.com/', '');
    link.href = 'https://codespaces.new/' + path + '?quickstart=1';
  });

  document.querySelectorAll('[data-repo-clone]').forEach(function (command) {
    command.textContent = 'git clone ' + repositoryUrl + '.git';
  });
})();
