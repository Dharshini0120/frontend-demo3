import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_URL + '/graphql',
  //uri: 'http://134.199.223.242:4001/graphql',
  fetchOptions: {
    mode: 'cors',
  },
});

const authLink = setContext((_, { headers }) => {
  if (typeof window === 'undefined') return { headers };
  
  const userToken = sessionStorage.getItem('user_portal_token');
  const adminToken = sessionStorage.getItem('admin_portal_token');
  const token = userToken || adminToken;

  
  return {
    headers: {
      ...headers,
      ...(token && { authorization: `Bearer ${token}` }),
    }
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
