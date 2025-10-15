interface Order {
    productId: string;
    quantity: number;
    price: number;
}

class ValidationError extends Error {
    name: string
    constructor(message: string){
        super(message);
        this.name = 'ValidationError';
    }
}

class PaymentError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'PaymentError';
    }
}

function processOrder(order: Order) {
    if(order.quantity < 1) {
        //
        throw new ValidationError("Quantity must be greater than 0");
    }
    if (order.price < 0){
        throw new PaymentError('Price must be a positive number.');
    }
    console.log('Order was processed successfully.');

    function handleOrder (){
        try {
            processOrder(order)
        } catch (error) {
            if (error instanceof ValidationError)
            console.error("Validation Error:", error.message);
        }
    }
}




const order1: Order = {
    productId: "123",
    quantity: 2,
    price: 9.90
}

const order2: Order = {
    productId: "456",
    quantity: 0,
    price: 9.90
}

const order3: Order = {
    productId: "789",
    quantity: 2,
    price: -9.90
}

processOrder(order1);
processOrder(order2);
processOrder(order3);

// console.log(order1);
// console.log(order2);
// console.log(order3);
