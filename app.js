const EventEmitter=require('events');
const eventEmitter=new EventEmitter();
eventEmitter.on('greet',(name)=>{
    console.log(`Hello,${name}!`);
});
eventEmitter.on('farewell',(name)=>{
    console.log(`Goodbye,${name}!`);
});
const userAction=(action,name)=>{
    eventEmitter.emit(action,name);
};
const simulateUseractions=()=>{
userAction('greet','Alice');
userAction('farewell','Bot');
};
module.exports=simulateUseractions