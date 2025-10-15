interface Product {
    name: string;
    price: number;
}

const relatedProducts: Product[] = [
            {name: 'mouse', price: 20},
            {name: 'monitor', price: 80}
        ]

function getProductDetails() {
    return new Promise((resolve, _reject) => {
        const product: Product = {name: "Keyboard", price: 50};
        setTimeout(() => resolve(product), 1000)
    })
}

function getProductReviews() {
    return new Promise<string[]>((resolve, _reject) => {
        const reviews: string[] =['good product', 'excellent product'];
        setTimeout(() => resolve(reviews), 1000)
    })
}

function getRelatedProducts() {
    return new Promise<Product[]>((resolve, _reject) => {
        setTimeout(() => resolve(relatedProducts), 1000)
    })
}

getProductDetails()
.then(product => {console.log(product)
    return getProductReviews
})
.then(reviews => {
    console.log(reviews);
    return reviews();    
})
.then(relatedProducts => {
    console.log(relatedProducts);
    return relatedProducts();
})


// getProductReviews()
// .then(reviews => console.log(reviews));

getRelatedProducts()
.then(relatedProducts => console.log(relatedProducts))

