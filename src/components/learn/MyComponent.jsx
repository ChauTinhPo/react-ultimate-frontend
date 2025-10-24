// component = html + css + javascript

import './style.css'
// const data="Hi Phong" //String
// const data=25 //number
// const data=true //boolean
// const data= undefined;
// const data=null;
// const data= [1,2,3] //array
// const data=25
const data= {
    name:"Phong",
    age:"22"
} //object
const MyComponent = () => {
  return (
    <>
        <div>{JSON.stringify(data)} đẹp trai</div>
        {/* <div>{data.name} đẹp trai</div> */} 
        {/* Khi sử dụng chuỗi không bị lỗi */}
        <div>{console.log("Phong")}</div>
        <div className="child" 
        style={
            {borderRadius:"10px"} //Dấu ngoặc kép thứ hai là sử dụng đối tượng objiect
        } //Dấu ngoặc kép thứ nhất ám chỉ sử dụng JS trong HTML
        >child</div>
    </>
        
  );
}


export default MyComponent;