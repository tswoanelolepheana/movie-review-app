import { CreateNewMovieProjectData, CreateNewMovieProjectVariables, GetMovieProjectData, GetMovieProjectVariables, AddProjectSceneData, AddProjectSceneVariables, ListMediaAssetsForUserData, ListMediaAssetsForUserVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateNewMovieProject(options?: useDataConnectMutationOptions<CreateNewMovieProjectData, FirebaseError, CreateNewMovieProjectVariables>): UseDataConnectMutationResult<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;
export function useCreateNewMovieProject(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNewMovieProjectData, FirebaseError, CreateNewMovieProjectVariables>): UseDataConnectMutationResult<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;

export function useGetMovieProject(vars: GetMovieProjectVariables, options?: useDataConnectQueryOptions<GetMovieProjectData>): UseDataConnectQueryResult<GetMovieProjectData, GetMovieProjectVariables>;
export function useGetMovieProject(dc: DataConnect, vars: GetMovieProjectVariables, options?: useDataConnectQueryOptions<GetMovieProjectData>): UseDataConnectQueryResult<GetMovieProjectData, GetMovieProjectVariables>;

export function useAddProjectScene(options?: useDataConnectMutationOptions<AddProjectSceneData, FirebaseError, AddProjectSceneVariables>): UseDataConnectMutationResult<AddProjectSceneData, AddProjectSceneVariables>;
export function useAddProjectScene(dc: DataConnect, options?: useDataConnectMutationOptions<AddProjectSceneData, FirebaseError, AddProjectSceneVariables>): UseDataConnectMutationResult<AddProjectSceneData, AddProjectSceneVariables>;

export function useListMediaAssetsForUser(vars: ListMediaAssetsForUserVariables, options?: useDataConnectQueryOptions<ListMediaAssetsForUserData>): UseDataConnectQueryResult<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
export function useListMediaAssetsForUser(dc: DataConnect, vars: ListMediaAssetsForUserVariables, options?: useDataConnectQueryOptions<ListMediaAssetsForUserData>): UseDataConnectQueryResult<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
