// event loop tells us about the squence of execution of sync and async code
// everthing has to be pushed isnide the call stack in order to get executed
// first all the sync code gets executed
// then the microtask queue is emptied and then the callback queue or macro task queue
// microtask queue is used for promises and callback for settimeout
// settimeout is not part of js it is part of web apis


