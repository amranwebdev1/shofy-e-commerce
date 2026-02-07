import {NextRequest,NextResponse} from "next/server" 
import {Product} from "../../../../Type"
import Stripe from "stripe"

export const POST = async(request:NextRequest)=>{
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  try{
    const reqBody = await request.json()
    const {items,email} = reqBody;
    const extractingItems = await items?.map((item:Product)=>({
      quantity:item?.quantity,
      price_data:{
        currency:"usd",
        unit_amount:Math.round(item?.price * 100),
        product_data:{
          name:item?.title, 
          description:item?.description,
          images:item?.images,
        },
      },
    }))
    
    const session = await stripe.checkout.sessions.create({
      payment_method_types:["card"],
      line_items:extractingItems,
      mode:"payment",
      success_url:`${process.env.NEXTAUTH_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:`${process.env.NEXTAUTH_URL}/cancel`,
      metadata:{
        email,
      }
    })
    console.log(session)
    return NextResponse.json({
      message:"Aliv",
      successs:true,
      url:session.url
    })
  }catch(error:unknown){
    return NextResponse.json({error:error?.message},{status:500})
  }
}