const jobData = require('../model/jobModel');

exports.addJob = async (req ,res)=>{
    
    const jobTitle = req.body.jobTitle;
    const company = req.body.copanyName;
    const location = req.body.location;
    const jobType = req.body.jobType;
    const salary = req.body.salary;
    const jobDescription = req.body.jobDescription;

    const response = await jobData.create({
        jobTitle,
        company,
        location,
        jobType,    
        salary,
        jobDescription
    })
    console.log(response);
}