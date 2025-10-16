const {BeforeAll, AfterAll} = require('@cucumber/cucumber');

BeforeAll(()=>{
    console.log("Starting tests...");
});

AfterAll(()=>{
    console.log("All tests completed..");
});