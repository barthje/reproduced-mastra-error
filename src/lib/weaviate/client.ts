import weaviate from "weaviate-client";

export const getWeaviateClient = async () => {
  if (
    !process.env.WEAVIATE_HTTP_HOST ||
    !process.env.WEAVIATE_HTTP_PORT ||
    !process.env.WEAVIATE_GRPC_HOST ||
    !process.env.WEAVIATE_GRPC_PORT
  ) {
    throw new Error("Missing environment variables for Weaviate client");
  }

  const client = await weaviate.connectToCustom({
    httpHost: process.env.WEAVIATE_HTTP_HOST,
    httpPort: +process.env.WEAVIATE_HTTP_PORT,
    grpcHost: process.env.WEAVIATE_GRPC_HOST,
    grpcPort: +process.env.WEAVIATE_GRPC_PORT,
  });
  return client;
};
