const axios = require('axios');
const multer = require('multer');
const validation = require('../Validations/postSchema.js');

const url = process.env.API_URL;


// exports.getPosts = async (req,res) => {
//     try{
//         const { data } = await axios.get(`${url}/posts`);
//         res.json(data);
//     }
//     catch(error){
//         console.log(error);
//     }
// }

exports.getPosts = async (req,res) => {
    try{
        const { data } = await axios.get(`${url}/posts`);
        res.json(req.files);
        res.json(data);
    }
    catch(error){
        console.log(error);
    }
}

exports.createPost = async (req,res) => {
    try{
        const {data} = await axios.post(`${url}/posts`, req.body);
        res.json(data);
    }
    catch(error){
        console.log(error);
    }
}

exports.updatePost = async (req,res) => {
    try{
        const{ data } = await axios.put(`${url}/posts/${req.params.id}`, req.body);
        res.json(data);
    }
    catch(error){
        console.log(error);
    }
}

exports.deletePost = async (req,res) => {
    try{
        const { data } = await axios.put(`${url}/posts/${req.params.id}`);
        res.json({
            Message: "Post Deleted Successfully"
        })
    }
    catch(error){
        console.log(error);
    }
}

exports.uploadFiles = async (req,res) => {
    res.json(req.files);
}

exports.sendPosts = async (req, res) => {
  try {
    const files = req.files;
    const { name, email, password } = req.body;
    const { data } = await axios.get(`${url}/posts`);

    // Combine everything in response
    return res.json({
      uploadedFiles: files,
      formData: { name, email, password },
      apiData: data,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};



exports.getPostsZod = async(req, res) => {
    try{
        const { data } = await axios.get(`${url}/posts`);
        res.json(data);
    }
    catch(error){
        console.log(error);
    }
}

exports.createPostZod = async(req,res) => {
    try{

        
        const parsedData = validation.safeParse(req.body);
        
        if(!parsedData.success){
             return res.status(400).json({
                message: "Validation Failed"
                
             })
        }
        const { data } = await axios.post(`${url}/posts`, req.body);
        res.json(req.body);
    }
    catch(error){
        console.log(error);
    }
}
