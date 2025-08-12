import { axiosInstance } from "./instance";

 async function getAllProdbyCategories(id){
    const res = await axiosInstance.get(`/categories/${id}`)
    return res
}
 async function getSlider(){
    const res = await axiosInstance.get('/slider')
    return res.data
}
 async function getProdbyDiscount(){
    const res = await axiosInstance.get('/products/discounted')
    return res.data
}
 async function getAllProducts(limit, page){
    const res = await axiosInstance.get(`/products?limit=${limit}&page=${page}`)
    return res.data
}
 async function getAllProductsById(id){
    const res = await axiosInstance.get(`/products/${id}`)
    return res.data
}
 async function getAllProductsByName(name){
    const res = await axiosInstance.get(`/products/search?name=${name}`)
    return res.data
}
 async function getAllProductsByCategory(id, limit, page){
    const res = await axiosInstance.get(`/products/category/${id}?limit=${limit}&page=${page}`)
    return res.data
}
 async function getAllProductsBySubCategory(id, limit, page){
    const res = await axiosInstance.get(`/products/subcategory/${id}?limit=${limit}&page=${page}`)
    return res.data
}
 async function login(item){
    const res = await axiosInstance.post(`/auth/login`, item)
    return res.data
}
 async function register(item){
    const res = await axiosInstance.post(`/auth/register'`, item)
    return res.data
}
 async function verifyToken(){
    const res = await axiosInstance.get(`/auth/verify-token`)
    console.log("verify response", res.data); 
    return res.data
}
export {
    getAllProdbyCategories, getSlider,
    getProdbyDiscount, getAllProducts, 
    getAllProductsById, getAllProductsByName, 
    getAllProductsByCategory, getAllProductsBySubCategory,
    login, verifyToken, register
}