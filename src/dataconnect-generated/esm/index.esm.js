import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'movie-review-app',
  location: 'us-east4'
};

export const createNewMovieProjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewMovieProject', inputVars);
}
createNewMovieProjectRef.operationName = 'CreateNewMovieProject';

export function createNewMovieProject(dcOrVars, vars) {
  return executeMutation(createNewMovieProjectRef(dcOrVars, vars));
}

export const getMovieProjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMovieProject', inputVars);
}
getMovieProjectRef.operationName = 'GetMovieProject';

export function getMovieProject(dcOrVars, vars) {
  return executeQuery(getMovieProjectRef(dcOrVars, vars));
}

export const addProjectSceneRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddProjectScene', inputVars);
}
addProjectSceneRef.operationName = 'AddProjectScene';

export function addProjectScene(dcOrVars, vars) {
  return executeMutation(addProjectSceneRef(dcOrVars, vars));
}

export const listMediaAssetsForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMediaAssetsForUser', inputVars);
}
listMediaAssetsForUserRef.operationName = 'ListMediaAssetsForUser';

export function listMediaAssetsForUser(dcOrVars, vars) {
  return executeQuery(listMediaAssetsForUserRef(dcOrVars, vars));
}

