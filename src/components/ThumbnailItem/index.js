import './index.css'

const ThumbnailItem = props => {
  const {details, isActive, setActiveThumbnailId} = props
  const {id, thumbnailUrl, thumbnailAltText} = details

  const thumbnailClassName = isActive ? 'active' : 'inactive'

  const onClickThumb = () => {
    setActiveThumbnailId(id)
  }

  return (
    <li>
      <button type="button" className="thumb-btn" onClick={onClickThumb}>
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={thumbnailClassName}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
