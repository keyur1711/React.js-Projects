import React, { Component } from 'react'
import Newsitems from './Newsitems'

export class News extends Component {
    constructor(){
      super();
      this.state={
        articles:[],
        loading: false,
        page:1
      }
    }  

    async componentDidMount(){
      console.log("cdm");
      let url = "https://newsapi.org/v2/top-headlines?country=in&apiKey=478804375e6d4c8097bc9c694ebb87b6&page=1&pageSize=20";
      let data = await fetch(url);
      let parsedata = await data.json()
      console.log(parsedata);
      this.setState({articles: parsedata.articles})
    }

     handlepreviousclick = async ()=>{
      let url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=478804375e6d4c8097bc9c694ebb87b6&page=${this.state.page -1}&pageSize=20`;
      let data = await fetch(url);
      let parsedata = await data.json()
      console.log(parsedata);
      
      this.setState({
        
        page: this.state.page - 1,
        articles: parsedata.articles
      })
    }

     handlenextclick = async ()=>{
      let url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=478804375e6d4c8097bc9c694ebb87b6&page=${this.state.page +1}&pageSize=20`;
      let data = await fetch(url);
      let parsedata = await data.json()
      console.log(parsedata);
      
      this.setState({
        
        page: this.state.page + 1,
        articles: parsedata.articles
      })
    }
  render() {
    console.log("render")
    return (
      <div className='container my-3'>
        <h1 className='text-center'>NewsMonkey -Top Headlines</h1>
            <div className="row">
              {this.state.articles.map((element)=>{
                return <div className="col-md-4" key={element.url}>
                   <Newsitems title={element.title?element.title:""} description={element.description?element.description:""} imageurl={element.urlToimage} newsurl={element.url}/>
            </div>
              })}
        </div>
        <div className="container d-flex justify-content-between">
        <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlepreviousclick}>&larr; Previous</button>
        <button type="button" className="btn btn-dark" onClick={this.handlenextclick}>Next &rarr;</button>
        </div>
      </div>
    )
  }
}

export default News
