import React from "react";

class Read extends React.Component
{
    render() {
        return <h1>hello javascript</h1>

    }
}
class MyRead extends React.Component
{
    render(){
        return <h2>welcome to the javascript</h2>
        
    }
}
class Red  extends React.Component
{
    render(){
        return <div>
            <Read />
            <MyRead />
        </div>
    }
}

export default Red;