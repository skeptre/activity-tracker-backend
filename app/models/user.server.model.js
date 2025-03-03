const db= require("../../database")
const crypto = require('crypto');


//GET HASH
const getHash = function(password,salt){
    return crypto.pbkdf2Sync(password, salt, 100000, 256, 'sha256').toString('hex');

};

//CREATE ACCOUNT
const addUser= (user,done)=> {
    const salt= crypto.randomBytes(64);
    const hash= getHash(user.password,salt);

    const sql = 'INSERT INTO users (first_name,last_name,email,password,salt) VALUES (?,?,?,?,?)';
    let values=[user.first_name,user.last_name,user.email,hash,salt.toString('hex')];

    db.run(sql, values, function(err) {
        if (err) {
           
            if (err.code === 'SQLITE_CONSTRAINT') {          
                return done({ code: 'SQLITE_CONSTRAINT' });
            }
            return done(err);
        }
        return done(null, this.lastID); 
    });
}

//log in
const authenticateUser = (email,password,done)=>{
    const sql = 'SELECT user_id,password,salt FROM users WHERE email=?'

    db.get(sql,[email],(err,row)=>{
        if (err) return done(err)
        if(!row) return done(404)//wrong email

        if(row.salt === null) row.salt=''

        let salt = Buffer.from(row.salt,'hex')

        if (row.password === getHash(password,salt)){
            return done(null,row.user_id)
        }else{
            return done(404)//password isnt correct
        }

    })
}

//LOGOUT
const removetoken=(token,done)=>{
    const sql='UPDATE users SET session_token=null WHERE session_token=?'

    db.run(sql,[token],(err)=>{
        return done(err)
    })
}


//SET TOKEN
const set_token = (id,done)=>{
    let token = crypto.randomBytes(16).toString('hex')

    const sql= 'UPDATE users SET session_token=? WHERE user_id=?'
    db.run(sql,[token,id],(err)=>{
        return done(err,token)
    })
}

//GET TOKEN
const get_token= (id,done)=>{
    const sql= 'SELECT session_token FROM users WHERE user_id=?'
    
    db.get(sql,[id],(err,row)=> {
        if (err) return done(err);
        if (!row) return done(404); // User not found

        // If user is found, return the session token
        return done(null, row.session_token);
    })
}

const get_id_from_token = (token, done)=>{
    const sql = 'SELECT user_id FROM users where session_token =?'

    if(token === undefined|| token === null){
        return done(true, null);
    }

    db.get(sql, [token], function(err, row){
        if(err) return done(err);
        if(row){
            return done(null, row.user_id);
        }
        return done(true, null)
    })
}

//DELETE ACCOUNT
const deleteUser = (user_id, done) => {
    const sql = 'DELETE FROM users WHERE user_id = ?';

    db.run(sql, [user_id], function (err) {
        if (err) return done(err);
        if (this.changes === 0) return done({ code: 404 }); // No user found
        return done(null);
    });
};



module.exports ={
   addUser:addUser,
   authenticateUser:authenticateUser,
   removetoken:removetoken,
   set_token:set_token,
   get_token:get_token,
   get_id_from_token,
   deleteUser,
}