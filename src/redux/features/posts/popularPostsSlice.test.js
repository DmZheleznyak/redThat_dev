import { jest } from '@jest/globals'
import reducer, {fetchPopularPosts} from './popularPostsSlice.js'

global.fetch = jest.fn()

describe('Reddit Slice', () => {
    test('must back first state', () => {
        expect(reducer(undefined, {type: 'unknow'})).toEqual({
                popularPosts: [],
                status: 'idle',
                error: null
        })
    })

    test('change status to loading during start fetch', () => {
        const previousState = { popularPosts: [], status: 'idle', error: null }
        const action = {type: fetchPopularPosts.pending.type}
        expect(reducer(previousState, action)).toEqual({
            popularPosts: [],
            status: 'loading',
            error: null
        })
    })

    test('save posts after succeede fetch', () => {
        const previousState = {
            popularPosts: [],
            status: 'loading',
            error: null
        }
        const mockPopularPosts = [{id: 1, title: 'Test'}]
        const action = {type: fetchPopularPosts.fulfilled.type , payload: mockPopularPosts}

        expect(reducer(previousState, action)).toEqual({
            popularPosts: mockPopularPosts,
            status: 'succeeded',
            error: null
        })
    })

})