import React, { Component } from 'react'

export class Newsitems extends Component {
  

  render() {
    let {title,description,imageurl,newsurl} = this.props;
    return ( 
      <div className='my-3'>
        <div className="card" style={{width: "18rem"}}>
        <img src={!imageurl?"https://www.economist.com/img/b/1280/720/90/media-assets/image/20230805_WBD003.jpg":imageurl} className="card-img-top" alt="..."/>
        <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <a rel="norefetter" href={newsurl} target='_blank' className="btn btn-sm btn-dark">READ MORE</a>
        </div>
        </div>
      </div>
    )
  }
}

export default Newsitems
