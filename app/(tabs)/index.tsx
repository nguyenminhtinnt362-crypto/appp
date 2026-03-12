import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

/* ================= PRODUCTS ================= */

const PRODUCTS=[

{
id:"1",
name:"iPhone 15 Pro Max",
price:34990000,
category:"phone",
image:"https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_2__5_2_1_1_1_1_2_1_1.jpg",
specs:{
"Hệ điều hành":"iOS 17",
"Chip":"Apple A17 Pro",
"RAM":"8GB",
"Storage":"256GB",
"Màn hình":"6.7 inch OLED"
}
},

{
id:"2",
name:"Samsung Galaxy S24 Ultra",
price:32990000,
category:"phone",
image:"https://24hstore.vn/images/products/2024/01/17/large/galaxy-s24-ultra-titan-xam.jpg",
specs:{
"Hệ điều hành":"Android 14",
"Chip":"Snapdragon 8 Gen3",
"RAM":"12GB",
"Storage":"256GB",
"Màn hình":"6.8 inch AMOLED"
}
},

{
id:"3",
name:"Laptop ASUS TUF Gaming",
price:21990000,
category:"laptop",
image:"https://nhatminhlaptop.com/upload/products/2024-09-23-11-22-20/asustufgamingf15fx5067-1.jpg",
specs:{
"Hệ điều hành":"Windows 11",
"CPU":"Intel Core i7",
"RAM":"16GB",
"GPU":"RTX 4060",
"SSD":"512GB"
}
},

{
id:"4",
name:"MacBook Air M3",
price:28990000,
category:"laptop",
image:"https://cdn.24h.com.vn/upload/1-2024/images/2024-03-10/1-1710061240-837-width740height495.jpg",
specs:{
"Hệ điều hành":"macOS",
"Chip":"Apple M3",
"RAM":"8GB",
"SSD":"256GB",
"Màn hình":"13.6 inch Retina"
}
},

{
id:"5",
name:"iPad Pro M4",
price:26990000,
category:"tablet",
image:"https://cdn2.fptshop.com.vn/unsafe/564x0/filters:quality(80)/Uploads/images/2015/Tin-Tuc/11/4/ipad-pro-11-inch-m4-2024-wi-fi-0.jpg",
specs:{
"Hệ điều hành":"iPadOS",
"Chip":"Apple M4",
"RAM":"8GB",
"Storage":"256GB",
"Màn hình":"11 inch OLED"
}
}

];

/* ================= HOME BUTTON ================= */

const HomeButton=({goHome}:any)=>(
<Pressable
style={{
position:"absolute",
top:40,
left:15,
backgroundColor:"#667eea",
padding:8,
borderRadius:8,
zIndex:10
}}
onPress={goHome}
>
<Text style={{color:"#fff"}}>🏠 Home</Text>
</Pressable>
);

/* ================= APP ================= */

export default function App(){

const[screen,setScreen]=useState("login");

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const[address,setAddress]=useState("");
const[phone,setPhone]=useState("");

const[search,setSearch]=useState("");
const[category,setCategory]=useState("all");

const[selected,setSelected]=useState<any>(null);

const[cart,setCart]=useState<any[]>([]);
const[qty,setQty]=useState<any>({});

const[favorite,setFavorite]=useState<any[]>([]);

const[orders,setOrders]=useState<any[]>([]);

const[rating,setRating]=useState(0);

const[payment,setPayment]=useState("cash");

/* ================= LOGIN ================= */

if(screen==="login"){

return(

<View style={styles.center}>

<Text style={styles.title}>ShopAI</Text>

<TextInput
placeholder="Email"
style={styles.input}
value={email}
onChangeText={setEmail}
/>

<TextInput
placeholder="Password"
secureTextEntry
style={styles.input}
value={password}
onChangeText={setPassword}
/>

<Pressable style={styles.btn} onPress={()=>setScreen("home")}>
<Text style={styles.btnText}>Đăng nhập</Text>
</Pressable>

<Pressable onPress={()=>setScreen("register")}>
<Text>Chưa có tài khoản? Đăng ký</Text>
</Pressable>

</View>

)
}

/* ================= REGISTER ================= */

if(screen==="register"){

return(

<View style={styles.center}>
<HomeButton goHome={()=>setScreen("home")} />

<Text style={styles.title}>Đăng ký</Text>

<TextInput placeholder="Email" style={styles.input}/>
<TextInput placeholder="Password" style={styles.input}/>
<TextInput placeholder="Nhập lại Password" style={styles.input}/>

<Pressable
style={styles.btn}
onPress={()=>{
Alert.alert("Đăng ký thành công")
setScreen("login")
}}
>
<Text style={styles.btnText}>Tạo tài khoản</Text>
</Pressable>

</View>

)
}

/* ================= HOME ================= */

if(screen==="home"){

const filtered=PRODUCTS.filter(p=>
(category==="all"||p.category===category)&&
p.name.toLowerCase().includes(search.toLowerCase())
);

return(

<View style={{flex:1}}>

<Text style={styles.header}>
ShopAI 🛒({cart.length})
</Text>

<TextInput
placeholder="🔍 Tìm sản phẩm"
style={styles.input}
value={search}
onChangeText={setSearch}
/>

<View style={styles.categoryRow}>

<Pressable onPress={()=>setCategory("all")}><Text>All</Text></Pressable>
<Pressable onPress={()=>setCategory("phone")}><Text>Phone</Text></Pressable>
<Pressable onPress={()=>setCategory("laptop")}><Text>Laptop</Text></Pressable>
<Pressable onPress={()=>setCategory("tablet")}><Text>Tablet</Text></Pressable>

</View>

<FlatList
data={filtered}
keyExtractor={item=>item.id}
renderItem={({item})=>(

<View style={styles.card}>

<Image source={{uri:item.image}} style={styles.image}/>

<Text style={styles.name}>{item.name}</Text>

<Text style={styles.price}>
{item.price.toLocaleString()} VNĐ
</Text>

<View style={{flexDirection:"row"}}>

<Pressable
style={styles.smallBtn}
onPress={()=>{
setSelected(item)
setScreen("detail")
}}
>
<Text style={styles.btnText}>Chi tiết</Text>
</Pressable>

<Pressable
style={styles.smallBtn}
onPress={()=>{

setCart([...cart,item])

setQty({
...qty,
[item.id]:(qty[item.id]||0)+1
})

Alert.alert("Đã thêm vào giỏ")

}}
>
<Text style={styles.btnText}>🛒</Text>
</Pressable>

<Pressable
style={styles.smallBtn}
onPress={()=>{

setFavorite([...favorite,item])
Alert.alert("Đã yêu thích")

}}
>
<Text style={styles.btnText}>❤️</Text>
</Pressable>

</View>

</View>

)}
/>

<View style={styles.bottomBar}>

<Pressable onPress={()=>setScreen("home")}>
<Text>🏠 Home</Text>
</Pressable>

<Pressable onPress={()=>setScreen("cart")}>
<Text>🛒 Cart</Text>
</Pressable>

<Pressable onPress={()=>setScreen("favorite")}>
<Text>❤️ Favorite</Text>
</Pressable>

<Pressable onPress={()=>setScreen("orders")}>
<Text>📦 Orders</Text>
</Pressable>

<Pressable onPress={()=>setScreen("profile")}>
<Text>👤 Profile</Text>
</Pressable>

</View>

</View>

)
}

/* ================= DETAIL ================= */

if(screen==="detail"){

return(

<View style={{flex:1}}>
<HomeButton goHome={()=>setScreen("home")} />

<Image source={{uri:selected.image}} style={styles.detailImage}/>

<Text style={styles.name}>{selected.name}</Text>

<Text style={styles.price}>
{selected.price.toLocaleString()} VNĐ
</Text>

<Text style={{fontWeight:"bold",marginTop:10}}>
Thông số kỹ thuật
</Text>

{Object.entries(selected.specs).map(([key,value])=>(
<View
key={key}
style={{
flexDirection:"row",
justifyContent:"space-between",
padding:8,
borderBottomWidth:1,
borderColor:"#eee"
}}
>

<Text style={{fontWeight:"bold"}}>{key}</Text>
<Text>{value}</Text>

</View>
))}

<View style={{flexDirection:"row",marginTop:10}}>

{[1,2,3,4,5].map(i=>(
<Pressable key={i} onPress={()=>setRating(i)}>
<Text style={{fontSize:25}}>
{i<=rating?"⭐":"☆"}
</Text>
</Pressable>
))}

</View>

<Pressable
style={styles.btn}
onPress={()=>{

setCart([...cart,selected])

Alert.alert("Đã thêm vào giỏ")

}}
>
<Text style={styles.btnText}>Thêm giỏ</Text>
</Pressable>

</View>

)
}

/* ================= CART ================= */

if(screen==="cart"){

const total=cart.reduce((t,i)=>t+(i.price*(qty[i.id]||1)),0)

return(

<View style={{flex:1}}>
<HomeButton goHome={()=>setScreen("home")} />

<Text style={styles.title}>Giỏ hàng</Text>

<FlatList
data={cart}
keyExtractor={(item,index)=>item.id+index}
renderItem={({item})=>(

<View style={styles.card}>

<Text>{item.name}</Text>

<Text>{item.price.toLocaleString()} VNĐ</Text>

<Text>Số lượng: {qty[item.id]||1}</Text>

<View style={{flexDirection:"row"}}>

<Pressable
style={styles.smallBtn}
onPress={()=>{

setQty({
...qty,
[item.id]:(qty[item.id]||1)+1
})

}}
>
<Text style={styles.btnText}>+</Text>
</Pressable>

<Pressable
style={styles.smallBtn}
onPress={()=>{

setQty({
...qty,
[item.id]:Math.max((qty[item.id]||1)-1,1)
})

}}
>
<Text style={styles.btnText}>-</Text>
</Pressable>

</View>

</View>

)}
/>

<Text style={{padding:10,fontWeight:"bold"}}>
Tổng: {total.toLocaleString()} VNĐ
</Text>

<Pressable
style={styles.btn}
onPress={()=>setScreen("checkout")}
>
<Text style={styles.btnText}>Thanh toán</Text>
</Pressable>

</View>

)
}

/* ================= CHECKOUT ================= */

if(screen==="checkout"){

return(

<View style={styles.center}>
<HomeButton goHome={()=>setScreen("home")} />

<Text style={styles.title}>Thanh toán</Text>

<Text>SĐT: {phone}</Text>
<Text>Địa chỉ: {address}</Text>

<Text style={{marginTop:20,fontWeight:"bold"}}>Chọn phương thức:</Text>

<Pressable style={styles.payment} onPress={()=>setPayment("Cash")}>
<Text>💵 Cash (COD)</Text>
</Pressable>

<Pressable style={styles.payment} onPress={()=>setPayment("Bank")}>
<Text>🏦 Bank Transfer</Text>
</Pressable>

<Pressable style={styles.payment} onPress={()=>setPayment("Visa")}>
<Text>💳 Visa</Text>
</Pressable>

<Text style={{marginTop:10}}>Đã chọn: {payment}</Text>

<Pressable
style={styles.btn}
onPress={()=>{

setOrders([
...orders,
{
items:cart,
phone:phone,
address:address,
payment:payment,
status:"Đang xử lý"
}
])

setCart([])

Alert.alert("Đặt hàng thành công")

setScreen("home")

}}
>
<Text style={styles.btnText}>Xác nhận</Text>
</Pressable>

</View>

)
}

/* ================= FAVORITE ================= */

if(screen==="favorite"){

return(

<View style={{flex:1}}>
<HomeButton goHome={()=>setScreen("home")} />

<Text style={styles.title}>Yêu thích</Text>

<FlatList
data={favorite}
keyExtractor={item=>item.id}
renderItem={({item})=>(

<View style={styles.card}>

<Image source={{uri:item.image}} style={styles.image}/>

<Text>{item.name}</Text>

<Text>{item.price.toLocaleString()} VNĐ</Text>

</View>

)}
/>

</View>

)
}

/* ================= ORDERS ================= */

if(screen==="orders"){

return(

<View style={{flex:1}}>
<HomeButton goHome={()=>setScreen("home")} />

<Text style={styles.title}>Đơn hàng</Text>

<FlatList
data={orders}
renderItem={({item})=>(

<View style={styles.card}>

<Text>Trạng thái: {item.status}</Text>

<Text>SĐT: {item.phone}</Text>

<Text>Địa chỉ: {item.address}</Text>

<Text>Thanh toán: {item.payment}</Text>

</View>

)}
/>

</View>

)
}

/* ================= PROFILE ================= */

if(screen==="profile"){

return(

<View style={styles.center}>
<HomeButton goHome={()=>setScreen("home")} />

<Text style={styles.title}>Tài khoản</Text>

<Text>Email: {email}</Text>

<TextInput
placeholder="Nhập SĐT"
style={styles.input}
value={phone}
onChangeText={setPhone}
/>

<TextInput
placeholder="Nhập địa chỉ"
style={styles.input}
value={address}
onChangeText={setAddress}
/>

<Pressable
style={styles.btn}
onPress={()=>Alert.alert("Đã lưu")}
>
<Text style={styles.btnText}>Lưu</Text>
</Pressable>

</View>

)
}

}

/* ================= STYLE ================= */

const styles=StyleSheet.create({

center:{flex:1,justifyContent:"center",alignItems:"center"},

title:{fontSize:22,fontWeight:"bold",marginBottom:20},

header:{fontSize:22,fontWeight:"bold",padding:10},

input:{
width:"90%",
borderWidth:1,
borderColor:"#ccc",
borderRadius:8,
padding:10,
marginBottom:10
},

card:{
backgroundColor:"#fff",
margin:10,
padding:10,
borderRadius:10,
elevation:3
},

image:{
width:"100%",
height:150,
borderRadius:10,
resizeMode:"contain"
},

detailImage:{
width:"100%",
height:250,
resizeMode:"contain"
},

name:{fontSize:16,fontWeight:"bold"},

price:{color:"red"},

btn:{
backgroundColor:"#667eea",
padding:10,
borderRadius:8,
marginTop:10,
alignItems:"center"
},

smallBtn:{
backgroundColor:"#667eea",
padding:8,
borderRadius:6,
marginRight:5
},

btnText:{color:"#fff"},

categoryRow:{
flexDirection:"row",
justifyContent:"space-around",
marginBottom:10
},

bottomBar:{
flexDirection:"row",
justifyContent:"space-around",
padding:10,
borderTopWidth:1
},

payment:{
borderWidth:1,
borderColor:"#ccc",
padding:10,
borderRadius:8,
marginTop:10,
width:"80%",
alignItems:"center"
}

});