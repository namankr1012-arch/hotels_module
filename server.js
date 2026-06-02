const express=require('express');
const app=express();

const db=require('./db');

const menuItem=require('./models/menuItem');

const bodyParser = require('body-parser');
app.use(bodyParser.json());

app.get('/',function (req,res) {
    res.send('welcome back')
})


    

    

    app.post('/hello',async(req,res)=>{
      try{
        const data=req.body;
        const tray=new menuItem(data);
        const response=await tray.save();
        console.log('data saved');
        res.status(200).json(response);
      }catch(err)
      {
        console.log(err);
       res.status(500).json({error:'Internal Server error'});
      }
    })

    const personRoutes =require("./routes/personRoutes");
    app.use('/person',personRoutes);

app.listen(3000 ,()=>{
    console.log(" server is running on port 3000")
})