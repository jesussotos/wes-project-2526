import Products, { Product } from '@/models/Product'
import Orders, { Order } from '@/models/Order'
import connect from '@/lib/mongoose'
import { Types } from 'mongoose'
import Users, { User } from '@/models/User'
import bcrypt from 'bcrypt'


const ProductProjection = {
    name: true,
    price: true,
    img: true,
    description: true,
  }

const productsProjection = {
    __v: false,
  }

  const cartUserProjection = {
    _id: true,
    cartItems: {
      product: true,
      qty: true,
    },
  }
const cartdeleteUserProjection = {
  _id: false,
    cartItems: {
      product: true,
      qty: true,
    },
  }
export interface GetProductsResponse {
  products: (Product & { _id: Types.ObjectId })[]
}
export interface ErrorResponse {
  error: string
  message: string
}
export async function getProducts(): Promise<GetProductsResponse> {
  await connect()

  const productsProjection = {
    __v: false,
  }
  const products = await Products.find({}, productsProjection)

  return {
    products,
  }
}
export interface CreateUserResponse {
  _id: Types.ObjectId
}

export async function createUser(user: {
  email: string
  password: string
  name: string
  surname: string
  address: string
  birthdate: Date
}): Promise<CreateUserResponse | null> {
  await connect()

  const prevUser = await Users.find({ email: user.email })

  if (prevUser.length !== 0) {
    return null
  }

const hash = await bcrypt.hash(user.password, 10)
const doc: User = {
  ...user,
  password: hash,
  birthdate: new Date(user.birthdate),
  cartItems: [],
  orders: [],
}

const newUser = await Users.create(doc)


  return {
    _id: newUser._id,
  }
}
export interface GetUserResponse extends Pick<
  User,
  'email' | 'name' | 'surname' | 'address' | 'birthdate'
> {
  _id: Types.ObjectId
}

export async function getUser(
  userId: Types.ObjectId | string
): Promise<GetUserResponse | null> {
  await connect()

  const userProjection = {
    email: true,
    name: true,
    surname: true,
    address: true,
    birthdate: true,
  }
  const user = await Users.findById(userId, userProjection)

  return user
}



// Get CartUser

export interface CartItemPopulated {
  product: Product & { _id: Types.ObjectId }
  qty: number
}

export interface GetCartUserResponse {
  _id: Types.ObjectId
  cartItems: CartItemPopulated[]
}
export async function getCartUser(
  userId: Types.ObjectId | string
): Promise<GetCartUserResponse | null> {
  await connect()

  const userCart = await Users.findById(userId, cartUserProjection).populate<{
    cartItems: CartItemPopulated[]
  }>('cartItems.product', productsProjection)

  return userCart
}

//get product/product[id]

export interface GetProductResponse extends Pick<
  Product,
  'name' | 'price' | 'img' | 'description'
> {
  _id: Types.ObjectId
}
export async function getProduct(
  ProductId: Types.ObjectId | string
): Promise<GetProductResponse | null> {
  await connect()
  
  const product = await Products.findById(ProductId, ProductProjection)
  return product
}

//getOrder

export interface GetOrderResponse {
  orders: (Order & { _id: Types.ObjectId })[]
}
export async function getOrder(
  userId: Types.ObjectId | string
): Promise<GetOrderResponse | null> {
  await connect()

  const orderUserProjection = {
    _id: false,
    orders: true,
  }

  const orderProjection = {
    __v: false,
  }

  const order = await Users.findById(userId, orderUserProjection).populate<{
    orders: (Order & { _id: Types.ObjectId })[]
  }>({
    path: 'orders',
    model: Orders,
    select: orderProjection,
    
  })

  return order as unknown as GetOrderResponse | null
}

export interface DeleteCartUserResponse  {
    cartItems:{product:Product, qty:number}[]
}
export async function deleteProduct(
  userId: Types.ObjectId | string, productId: Types.ObjectId | string
): Promise<DeleteCartUserResponse | ErrorResponse> {
  await connect()


  const userCart = await Users.findById(userId)
  if (userCart==null){
    return  {
            error: 'UserNotFound',
            message: 'User not found',
          } 
  }

  const cartItem = userCart?.cartItems.find((cartItem) => cartItem.product._id.equals(productId))

  if (cartItem==null){
    return {
            error: 'ProductNotFound',
            message: 'Product not found',
          } 
  }

  userCart?.cartItems.splice(userCart?.cartItems.indexOf(cartItem!), 1) 

  await userCart.save()

  
const response = await userCart.populate<{cartItems:{product:Product, qty:number}[]}>('cartItems.product',productsProjection)

  return {cartItems: response.cartItems}
}

export interface GetOrderIdResponse extends Omit<Order, 'orderitems'> {
  _id: Types.ObjectId
  orderitems: (Omit<Order['orderitems'][number], 'product'> & {
    product: Product & { _id: Types.ObjectId }
  })[]
}

export async function getOrderId(
  userId: Types.ObjectId | string, orderId: Types.ObjectId | string
): Promise<GetOrderIdResponse | null> {
  await connect()

  const user = await Users.findById(userId, { orders: true })
  if (!user) {
    return null
  }

  const response = await Orders.findOne({
    _id: { $eq: orderId, $in: user.orders },
  })

    .select({ __v: false })
    .populate<Pick<GetOrderIdResponse, 'orderitems'>>({
      path: 'orderitems.product',
      model: Products,
      select: ProductProjection,
    })

  if (!response) {
    return null
  }

  return response
}


export interface CreateOrderResponse {
  _id: Types.ObjectId
}

export async function createOrder(
  userId: Types.ObjectId | string,
  order: {
    address: string
    cardHolder: string
    cardNumber: string
  }
): Promise<CreateOrderResponse | null> {
  await connect()

  // Carrito del usuario con los productos poblados (para conocer su precio)
  const user = await Users.findById(userId).populate<{
    cartItems: CartItemPopulated[]
  }>({
    path: 'cartItems.product',
    model: Products,
  })

  if (!user || user.cartItems.length === 0) {
    return null
  }

  const doc: Order = {
    address: order.address,
    cardHolder: order.cardHolder,
    cardNumber: order.cardNumber,
    date: new Date(),
    orderitems: user.cartItems.map((cartItem) => ({
      product: cartItem.product._id,
      qty: cartItem.qty,
      price: cartItem.product.price, // precio en el momento de la compra
    })),
  }

  const newOrder = await Orders.create(doc)

  // Se añade el pedido al usuario y se vacía su carrito
  await Users.updateOne(
    { _id: userId },
    { $push: { orders: newOrder._id }, $set: { cartItems: [] } }
  )

  return {
    _id: newOrder._id,
  }
}

export interface putProductresponse {
  _id: Types.ObjectId
  cartItems: CartItemPopulated[]
  encontrado: boolean
}

export async function putProduct(
  userId: Types.ObjectId | string, 
  product:{
    qty:number,
  }, productId: Types.ObjectId | string
): Promise<putProductresponse | null> {
  await connect()

  const userCartp = await Users.findById(userId)
  const productp = await Products.findById(productId)
  let encontrado =false

  if (userCartp === null || productp === null) {
    return null
  }

  const productCart = userCartp.cartItems.find((cartItem) =>
    cartItem.product.equals(productId)
  )

  if (productCart == null){
    userCartp.cartItems.push({
      product: productp._id,
      qty: product.qty,
    })
    encontrado=false
    
  }
  else{
    productCart.qty = product.qty
    encontrado=true
  }

  await userCartp.save()

  const userCart = await getCartUser(userId)
  if (userCart === null) {
    return null
  }

  return {
    _id: userCart._id,
    cartItems: userCart.cartItems,
    encontrado: encontrado,
  }

}

export interface CheckCredentialsResponse {
  _id: Types.ObjectId
}

export async function checkCredentials(
  email: string,
  password: string
): Promise<CheckCredentialsResponse | null> {
  await connect()

  const user = await Users.findOne({email:email})

  if (!user){
    return null
  }

  const match = await bcrypt.compare(password, user.password)
  if(!match){
    return null
  }
  return { _id: user.id}
}
