import { Layout } from "../components";
import { gql } from "../__generated__/";

const GET_TRACKS = gql(`
  query getCardData {
  tracksForHome {
    title
    thumbnail
    length
    modulesCount
    author {
      name
      photo
    }
  }
}
  `)
const Tracks = () => {
  return <Layout grid> </Layout>;
};

export default Tracks;
