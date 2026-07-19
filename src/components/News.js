import React, {useEffect,useState} from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";


const News = (props) =>  {
   
const[articles,setArticles] = useState([])
const[loading,setLoading] = useState(true)
const[page,setPage] = useState(1)
const[totalResults,setTotalResults] = useState(0)
  // document.title = `${capitalize(props.category)}- NewsMonkey `
 
  const capitalize = (str) => {
  if (!str) return ''; // Handle empty strings 
  return str.charAt(0).toUpperCase() + str.slice(1);
}

  const updateNews = async () =>{
    props.setProgress(0);
    let url =
      // `https://newsapi.org/v2/top-headlines?country=${props.country}&apiKey=744cd0ab7d5740f28bfff6bca5392c62&page=1&pageSize=${props.pageSize}`;
      `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=0f4ec42628f04b4baa140bbb2b4c1b7f&page=${page}&pageSize=${props.pageSize}`
     setLoading(true);
    let data = await fetch(url);
    props.setProgress(30);
    let parsedData = await data.json();
     props.setProgress(75);
     setArticles(parsedData.articles);
     setTotalResults(parsedData.totalResults);
     setLoading(false);
      props.setProgress(100);
  }

   useEffect(() => {
    updateNews();
      document.title = `${capitalize(props.category)}- NewsMonkey `

      //eslint-disable-next-line
    },[]);

      
  //  ///  for previous page
  // const handlePreClick = async() => {
  //   setPage(page-1);
  //   updateNews();
  // }

  //  /// for next page 
  // const handleNextClick = async() => {
  //   setPage(page+1);
  //   updateNews();
  // }

  const fetchMoreData = async() => {
      // `https://newsapi.org/v2/top-headlines?country=${props.country}&apiKey=744cd0ab7d5740f28bfff6bca5392c62&page=1&pageSize=${props.pageSize}`;
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=0f4ec42628f04b4baa140bbb2b4c1b7f&page=${page+1}&pageSize=${props.pageSize}`
      setPage(page+1);
      let data = await fetch(url);
    let parsedData = await data.json();
    setArticles(articles.concat(parsedData.articles));
       setTotalResults(parsedData.totalResults);
       
     };

 
  
    return (
      <>
        <h1 className="text-center" style={{margin:"25px", marginTop:"80px"}}>NewsMonkey: Top {capitalize(props.category)} Headlines </h1>
        {loading && <Spinner/>}
          <InfiniteScroll 
          dataLength = {articles.length}
          next = {fetchMoreData}
          hasMore = {articles.length !== totalResults}
          loader={<Spinner/>}
          >
            <div className="container">
          <div className="row">
          {articles.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title ? element.title : ""}
                  desc={element.description ? element.description : ""}
                  imgUrl={
                    element.urlToImage
                      ? element.urlToImage:"https://dims.apnews.com/dims4/default/fafad49/2147483647/strip/true/crop/3766x2118+0+196/resize/1440x810!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F60%2Fd1%2F6b7d48a36b85555fdb25de1a7846%2F2507588fc6bf409b8cb55797befd85e8"
                  }
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name
                  }
                />
              </div>
            );
          })}
        </div>
        </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between"> */}
          {/* <button disabled={page<=1} type="button" className="btn btn-dark" onClick={handlePreClick}>
            &larr; Previous
          </button>
          <button disabled={page + 1 > Math.ceil(totalResults/props.pageSize)} type="button" className="btn btn-dark" onClick={this.handleNextClick}>
            Next &rarr;
          </button> */}
        {/* </div> */}
      </>
    )};

News.defaultProps = {
    country : "us",
    pageSize : 5,
    category: "general"
    
  }

  News.propTypes = {
    country : PropTypes.string,
    pageSize: PropTypes.number,
    category : PropTypes.string,
  }

  export default News;