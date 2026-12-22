
// ==========================================
// CLOSURE-BASED EXECUTION TRACKER
// ==========================================

function createExecutionTracker(
    name = 'Automation Tracker'
) {

    const history = [];

    return {

        async execute(operationName, callback) {

            if (typeof callback !== 'function') {

                throw new TypeError(
                    'Callback must be a function'
                );
            }

            const started = Date.now();

            try {

                const result = await callback();

                history.push({

                    operation: operationName,

                    status: 'Completed',

                    duration: Date.now() - started
                });

                console.log(
                    operationName,
                    '- PASSED'
                );

                return result;

            } catch (error) {

                history.push({

                    operation: operationName,

                    status: 'Failed',

                    duration: Date.now() - started
                });

                console.log(
                    operationName,
                    '- FAILED'
                );

                throw error;
            }
        },


        getHistory() {

            return history.map(
                entry => ({ ...entry })
            );
        },


        getSummary() {

            return {

                name,

                total: history.length,

                completed: history.filter(
                    entry =>
                        entry.status === 'Completed'
                ).length,

                failed: history.filter(
                    entry =>
                        entry.status === 'Failed'
                ).length
            };
        },


        reset() {

            history.length = 0;
        }

    };
}


module.exports = {

    createExecutionTracker

};
