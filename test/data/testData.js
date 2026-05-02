/**
 * Test Data
 * Contains test data for automation tests
 */

module.exports = {
    // Valid users
    validUsers: {
        standard: {
            username: 'standard_user',
            password: 'secret_sauce'
        },
        problemUser: {
            username: 'problem_user',
            password: 'secret_sauce'
        },
        performanceGlitchUser: {
            username: 'performance_glitch_user',
            password: 'secret_sauce'
        }
    },

    // Invalid users
    invalidUsers: {
        invalidUsername: {
            username: 'invalid_user',
            password: 'secret_sauce'
        },
        invalidPassword: {
            username: 'standard_user',
            password: 'wrong_password'
        },
        emptyCredentials: {
            username: '',
            password: ''
        },
        lockedOut: {
            username: 'locked_out_user',
            password: 'secret_sauce'
        }
    },

    // Error messages
    errorMessages: {
        lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
        invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
        usernameRequired: 'Epic sadface: Username is required',
        passwordRequired: 'Epic sadface: Password is required'
    },

    // Sort options
    sortOptions: {
        nameAsc: 'az',
        nameDesc: 'za',
        priceLowHigh: 'lohi',
        priceHighLow: 'hilo'
    }
};
