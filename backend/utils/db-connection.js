const {Sequelize}=require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql'
    }
);

(async()=>{
    try {
        await sequelize.authenticate();
        console.log("established database connection successfully");
        
    } catch (error) {
        console.log(error);
        console.log('something went wrong');
        
    }
})();
module.exports=sequelize;