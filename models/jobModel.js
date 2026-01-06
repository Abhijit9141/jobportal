const mongoose = require('mongoose');

const jobData = new mongoose.Scheme({
    jobTitle:{
        type:String,
        required:true
    },
    company:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    jobType:{
        type:String,
        required:true
    },
    salary:{
        type:String,
        required:false
    },
    jobDescription:{
        type:String,
        required:true
    }   
})

const JobTitle = mongoose.model('JobTitle', jobData)
module.exports = JobTitle;