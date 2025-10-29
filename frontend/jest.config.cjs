/*module.exports = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/setupTests.js'],
    moduleNameMapper: {
        // CSS imports stub
        '\\.(css|less|scss|sass|styl)$': 'identity-obj-proxy',
        // Image/file stub
        '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
    },
};*/



module.exports = {
    // ... other configs
    transform: {
        '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
        // You may also need to handle CSS/asset imports if you encounter errors later:
        // '^.+\\.css$': 'jest-transform-stub',
        // ...
    },
    // ...
};