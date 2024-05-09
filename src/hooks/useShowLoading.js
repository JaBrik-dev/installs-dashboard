import store from 'src/redux/store'

import { setIsLoading } from 'src/redux/slices/loadingSlice'

export default function useShowLoading() {
  const { dispatch } = store

  return (isLoading) => {
    dispatch(setIsLoading(isLoading))
  }
}
