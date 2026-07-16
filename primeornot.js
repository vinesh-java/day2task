for (let num = 1; num <= 10; num++) {
    let isPrime = true;

    if (num <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        console.log(num + " is Prime");
    } else {
        console.log(num + " is Non-Prime");
    }
}