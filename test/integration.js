const path = require('node:path');
const { tests } = require('@iobroker/testing');

// Integration tests: install the adapter and start it in a test harness.
// See https://github.com/ioBroker/testing for details.
// Pin the controller: the package default is the "dev" dist-tag, which follows
// js-controller 8 betas and breaks setup without warning. A release must be
// reproducible, so the test runs against the current stable controller.
tests.integration(path.join(__dirname, '..'), { controllerVersion: '7.2.5' });
