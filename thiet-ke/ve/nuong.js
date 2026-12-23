if(process.env.PART){const [p,n]=process.env.PART.split('/').map(Number);JOBS.forEach(([m,f],i)=>{if(i%n==p)kho('g_'+m,f)})}
