// Point WP_BASE_URL at any WordPress site with this plugin active.
// The plugin creates the page the test visits when it is activated.
const { defineConfig } = require( '@playwright/test' );

module.exports = defineConfig( {
	testDir: './tests',
	testMatch: '*.spec.js',
	use: { baseURL: process.env.WP_BASE_URL || 'http://localhost:8888' },
} );
