module.exports = {
	apps: [
		{
			name: 'Stacked Chickens',
			script: 'bun',
			args: 'build/index.js',
			interpreter: 'none',
			env: {
				PORT: 5304,
				HOST: '0.0.0.0'
			}
		}
	]
};
