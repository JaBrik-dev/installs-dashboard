import PropTypes from 'prop-types'

import React from 'react'

import { CPagination, CPaginationItem } from '@coreui/react'

const Pagination = ({ currPage, pagesCount, nextPage, prevPage, setPage, align }) => {
  const handlePrevPage = () => {
    prevPage()
  }

  const handleNextPage = () => {
    nextPage()
  }

  const handleSetPage = (page) => {
    setPage(page)
  }

  const paginationItems = Array.from({ length: pagesCount }, (_, i) => i + 1).map((page) => {
    return (
      <CPaginationItem key={page} active={page === currPage} onClick={() => handleSetPage(page)}>
        {page}
      </CPaginationItem>
    )
  })

  return (
    <CPagination align={align} aria-label="Page navigation example">
      <CPaginationItem onClick={handlePrevPage}>Previous</CPaginationItem>
      {paginationItems}
      <CPaginationItem onClick={handleNextPage}>Next</CPaginationItem>
    </CPagination>
  )
}

Pagination.propTypes = {
  currPage: PropTypes.number,
  pagesCount: PropTypes.number,
  nextPage: PropTypes.func,
  prevPage: PropTypes.func,
  setPage: PropTypes.func,
  align: PropTypes.string,
}

export default Pagination
