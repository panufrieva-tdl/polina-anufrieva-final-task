class ShopApiClient {
    getProducts(): Promise
    searchProducts(keyword:string): Promise
    createAccount(user: ShopUser): Promise
    deleteAccount(email: string, password:string): Promise
    verifyLogin(email:string, password: string): Promise
};