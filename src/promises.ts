

const myPromise = new Promise((resolve, _reject) => {
// do something async
setTimeout(() => {
    resolve(["Got some Data!"])
}, 250);
});

myPromise
.then(data => console.log(data))
.catch(e => console.error(e));

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

wait(10 * 1000)
.then(() => console.log("10 seconds"))
.catch(e => console.error(e));

wait(1000).then(() => console.log("another one"));

