module.exports = {
    theme: {
        extend: {
            keyframes: {
                slideIn: {
                    '0%': { right: '-400px' },
                    '100%': { right: '0' },
                },
                slideOut: {
                    '0%': { right: '0' },
                    '100%': { right: '-400px' },
                },
            },
            animation: {
                slideIn: 'slideIn 0.3s ease forwards',
                slideOut: 'slideOut 0.3s ease forwards',
            },
        },
    },
    plugins: [],
}