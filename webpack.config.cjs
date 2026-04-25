const { watch } = require('fs')
const { devtools } = require('globals')
const path = require('path')

module.exports = {
	mode: 'development',

	entry: './js/script.js',
	output: {
		path: path.resolve(__dirname, 'dist'),
		filename: 'bundle.js',
	},
	watch: true,
	devtool: 'source-map',
	module: {},
	devServer: {
		contentBase: './dist',
	},
}
