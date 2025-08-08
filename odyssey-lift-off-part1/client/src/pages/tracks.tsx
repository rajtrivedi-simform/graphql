import React from "react";
import { useQuery } from "@apollo/client";
import { gql } from "../__generated__";
import { Layout } from "../components";
import TrackCard from "../containers/track-card";
import QueryResult from "../components/query-result";


/**
 * Tracks Page is the Catstronauts home page.
 * We display a grid of tracks fetched with useQuery with the TRACKS query
 */
const TRACKS = gql(`query GetTracks {
  tracksForHome {
    id
    title
    thumbnail
    length
    modulesCount
    author {
      id
      name
      photo
    }
  }
}`)


const Tracks = () => {
  const { loading, error, data } = useQuery(TRACKS)
  if (loading) return "Loading...";
  if(error) return error.message;

  return <QueryResult error={error} loading={loading} data={data}>
  {data?.tracksForHome?.map((track) => (
    <TrackCard key={track.id} track={track} />
  ))}
</QueryResult>;
};

export default Tracks;
