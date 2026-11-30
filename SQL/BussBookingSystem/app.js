const express =require('express');
const app = express();

const PORT =3002;
app.get('/',(req,res)=>{
    res.send('Bus Booking System API is running ');

});

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);

});
