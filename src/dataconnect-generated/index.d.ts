import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddProjectSceneData {
  projectScene_insert: ProjectScene_Key;
}

export interface AddProjectSceneVariables {
  movieProjectId: UUIDString;
  sceneType: string;
  position: number;
  startTime?: number | null;
  endTime?: number | null;
  textOverlay?: string | null;
  audioVolume?: number | null;
  mediaAssetId?: UUIDString | null;
}

export interface CreateNewMovieProjectData {
  movieProject_insert: MovieProject_Key;
}

export interface CreateNewMovieProjectVariables {
  title: string;
  userId: UUIDString;
  description?: string | null;
  thumbnailUrl?: string | null;
}

export interface ExportedMovie_Key {
  id: UUIDString;
  __typename?: 'ExportedMovie_Key';
}

export interface GetMovieProjectData {
  movieProject?: {
    id: UUIDString;
    title: string;
    description?: string | null;
    thumbnailUrl?: string | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    user: {
      id: UUIDString;
      displayName: string;
      email?: string | null;
      photoUrl?: string | null;
    } & User_Key;
      projectScenes_on_movieProject: ({
        id: UUIDString;
        sceneType: string;
        startTime?: number | null;
        endTime?: number | null;
        textOverlay?: string | null;
        audioVolume?: number | null;
      } & ProjectScene_Key)[];
  } & MovieProject_Key;
}

export interface GetMovieProjectVariables {
  id: UUIDString;
}

export interface ListMediaAssetsForUserData {
  mediaAssets: ({
    id: UUIDString;
    assetType: string;
    fileUrl: string;
    originalFilename?: string | null;
    duration?: number | null;
    createdAt: TimestampString;
  } & MediaAsset_Key)[];
}

export interface ListMediaAssetsForUserVariables {
  userId: UUIDString;
}

export interface MediaAsset_Key {
  id: UUIDString;
  __typename?: 'MediaAsset_Key';
}

export interface MovieProject_Key {
  id: UUIDString;
  __typename?: 'MovieProject_Key';
}

export interface ProjectScene_Key {
  id: UUIDString;
  __typename?: 'ProjectScene_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateNewMovieProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewMovieProjectVariables): MutationRef<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNewMovieProjectVariables): MutationRef<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;
  operationName: string;
}
export const createNewMovieProjectRef: CreateNewMovieProjectRef;

export function createNewMovieProject(vars: CreateNewMovieProjectVariables): MutationPromise<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;
export function createNewMovieProject(dc: DataConnect, vars: CreateNewMovieProjectVariables): MutationPromise<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;

interface GetMovieProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMovieProjectVariables): QueryRef<GetMovieProjectData, GetMovieProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMovieProjectVariables): QueryRef<GetMovieProjectData, GetMovieProjectVariables>;
  operationName: string;
}
export const getMovieProjectRef: GetMovieProjectRef;

export function getMovieProject(vars: GetMovieProjectVariables): QueryPromise<GetMovieProjectData, GetMovieProjectVariables>;
export function getMovieProject(dc: DataConnect, vars: GetMovieProjectVariables): QueryPromise<GetMovieProjectData, GetMovieProjectVariables>;

interface AddProjectSceneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddProjectSceneVariables): MutationRef<AddProjectSceneData, AddProjectSceneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddProjectSceneVariables): MutationRef<AddProjectSceneData, AddProjectSceneVariables>;
  operationName: string;
}
export const addProjectSceneRef: AddProjectSceneRef;

export function addProjectScene(vars: AddProjectSceneVariables): MutationPromise<AddProjectSceneData, AddProjectSceneVariables>;
export function addProjectScene(dc: DataConnect, vars: AddProjectSceneVariables): MutationPromise<AddProjectSceneData, AddProjectSceneVariables>;

interface ListMediaAssetsForUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMediaAssetsForUserVariables): QueryRef<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListMediaAssetsForUserVariables): QueryRef<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
  operationName: string;
}
export const listMediaAssetsForUserRef: ListMediaAssetsForUserRef;

export function listMediaAssetsForUser(vars: ListMediaAssetsForUserVariables): QueryPromise<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
export function listMediaAssetsForUser(dc: DataConnect, vars: ListMediaAssetsForUserVariables): QueryPromise<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;

