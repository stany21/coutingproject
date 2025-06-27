const counters=document.querySelectorAll(".counter");
counters.forEach(counter=>{
    counter.innerText='0';
    const updateCounter=()=>{
        const target=parseInt(counter.getAttribute("data-target"));
        //console.log(typeof target,target);
        const counter1=parseInt(counter.innerText);
        const increment=target/1000;
        if(counter1<target){
       counter.innerText=`${Math.ceil(counter1+increment)}`;
        setTimeout(updateCounter,10);
        }

    }
    updateCounter();
})