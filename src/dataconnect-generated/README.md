# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetMovieProject*](#getmovieproject)
  - [*ListMediaAssetsForUser*](#listmediaassetsforuser)
- [**Mutations**](#mutations)
  - [*CreateNewMovieProject*](#createnewmovieproject)
  - [*AddProjectScene*](#addprojectscene)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetMovieProject
You can execute the `GetMovieProject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMovieProject(vars: GetMovieProjectVariables): QueryPromise<GetMovieProjectData, GetMovieProjectVariables>;

interface GetMovieProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMovieProjectVariables): QueryRef<GetMovieProjectData, GetMovieProjectVariables>;
}
export const getMovieProjectRef: GetMovieProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMovieProject(dc: DataConnect, vars: GetMovieProjectVariables): QueryPromise<GetMovieProjectData, GetMovieProjectVariables>;

interface GetMovieProjectRef {
  ...
  (dc: DataConnect, vars: GetMovieProjectVariables): QueryRef<GetMovieProjectData, GetMovieProjectVariables>;
}
export const getMovieProjectRef: GetMovieProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMovieProjectRef:
```typescript
const name = getMovieProjectRef.operationName;
console.log(name);
```

### Variables
The `GetMovieProject` query requires an argument of type `GetMovieProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMovieProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetMovieProject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMovieProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetMovieProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMovieProject, GetMovieProjectVariables } from '@dataconnect/generated';

// The `GetMovieProject` query requires an argument of type `GetMovieProjectVariables`:
const getMovieProjectVars: GetMovieProjectVariables = {
  id: ..., 
};

// Call the `getMovieProject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMovieProject(getMovieProjectVars);
// Variables can be defined inline as well.
const { data } = await getMovieProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMovieProject(dataConnect, getMovieProjectVars);

console.log(data.movieProject);

// Or, you can use the `Promise` API.
getMovieProject(getMovieProjectVars).then((response) => {
  const data = response.data;
  console.log(data.movieProject);
});
```

### Using `GetMovieProject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMovieProjectRef, GetMovieProjectVariables } from '@dataconnect/generated';

// The `GetMovieProject` query requires an argument of type `GetMovieProjectVariables`:
const getMovieProjectVars: GetMovieProjectVariables = {
  id: ..., 
};

// Call the `getMovieProjectRef()` function to get a reference to the query.
const ref = getMovieProjectRef(getMovieProjectVars);
// Variables can be defined inline as well.
const ref = getMovieProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMovieProjectRef(dataConnect, getMovieProjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.movieProject);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.movieProject);
});
```

## ListMediaAssetsForUser
You can execute the `ListMediaAssetsForUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMediaAssetsForUser(vars: ListMediaAssetsForUserVariables): QueryPromise<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;

interface ListMediaAssetsForUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMediaAssetsForUserVariables): QueryRef<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
}
export const listMediaAssetsForUserRef: ListMediaAssetsForUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMediaAssetsForUser(dc: DataConnect, vars: ListMediaAssetsForUserVariables): QueryPromise<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;

interface ListMediaAssetsForUserRef {
  ...
  (dc: DataConnect, vars: ListMediaAssetsForUserVariables): QueryRef<ListMediaAssetsForUserData, ListMediaAssetsForUserVariables>;
}
export const listMediaAssetsForUserRef: ListMediaAssetsForUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMediaAssetsForUserRef:
```typescript
const name = listMediaAssetsForUserRef.operationName;
console.log(name);
```

### Variables
The `ListMediaAssetsForUser` query requires an argument of type `ListMediaAssetsForUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListMediaAssetsForUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `ListMediaAssetsForUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMediaAssetsForUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListMediaAssetsForUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMediaAssetsForUser, ListMediaAssetsForUserVariables } from '@dataconnect/generated';

// The `ListMediaAssetsForUser` query requires an argument of type `ListMediaAssetsForUserVariables`:
const listMediaAssetsForUserVars: ListMediaAssetsForUserVariables = {
  userId: ..., 
};

// Call the `listMediaAssetsForUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMediaAssetsForUser(listMediaAssetsForUserVars);
// Variables can be defined inline as well.
const { data } = await listMediaAssetsForUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMediaAssetsForUser(dataConnect, listMediaAssetsForUserVars);

console.log(data.mediaAssets);

// Or, you can use the `Promise` API.
listMediaAssetsForUser(listMediaAssetsForUserVars).then((response) => {
  const data = response.data;
  console.log(data.mediaAssets);
});
```

### Using `ListMediaAssetsForUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMediaAssetsForUserRef, ListMediaAssetsForUserVariables } from '@dataconnect/generated';

// The `ListMediaAssetsForUser` query requires an argument of type `ListMediaAssetsForUserVariables`:
const listMediaAssetsForUserVars: ListMediaAssetsForUserVariables = {
  userId: ..., 
};

// Call the `listMediaAssetsForUserRef()` function to get a reference to the query.
const ref = listMediaAssetsForUserRef(listMediaAssetsForUserVars);
// Variables can be defined inline as well.
const ref = listMediaAssetsForUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMediaAssetsForUserRef(dataConnect, listMediaAssetsForUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.mediaAssets);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.mediaAssets);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateNewMovieProject
You can execute the `CreateNewMovieProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNewMovieProject(vars: CreateNewMovieProjectVariables): MutationPromise<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;

interface CreateNewMovieProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewMovieProjectVariables): MutationRef<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;
}
export const createNewMovieProjectRef: CreateNewMovieProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNewMovieProject(dc: DataConnect, vars: CreateNewMovieProjectVariables): MutationPromise<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;

interface CreateNewMovieProjectRef {
  ...
  (dc: DataConnect, vars: CreateNewMovieProjectVariables): MutationRef<CreateNewMovieProjectData, CreateNewMovieProjectVariables>;
}
export const createNewMovieProjectRef: CreateNewMovieProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNewMovieProjectRef:
```typescript
const name = createNewMovieProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateNewMovieProject` mutation requires an argument of type `CreateNewMovieProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNewMovieProjectVariables {
  title: string;
  userId: UUIDString;
  description?: string | null;
  thumbnailUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateNewMovieProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNewMovieProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNewMovieProjectData {
  movieProject_insert: MovieProject_Key;
}
```
### Using `CreateNewMovieProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNewMovieProject, CreateNewMovieProjectVariables } from '@dataconnect/generated';

// The `CreateNewMovieProject` mutation requires an argument of type `CreateNewMovieProjectVariables`:
const createNewMovieProjectVars: CreateNewMovieProjectVariables = {
  title: ..., 
  userId: ..., 
  description: ..., // optional
  thumbnailUrl: ..., // optional
};

// Call the `createNewMovieProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNewMovieProject(createNewMovieProjectVars);
// Variables can be defined inline as well.
const { data } = await createNewMovieProject({ title: ..., userId: ..., description: ..., thumbnailUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNewMovieProject(dataConnect, createNewMovieProjectVars);

console.log(data.movieProject_insert);

// Or, you can use the `Promise` API.
createNewMovieProject(createNewMovieProjectVars).then((response) => {
  const data = response.data;
  console.log(data.movieProject_insert);
});
```

### Using `CreateNewMovieProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNewMovieProjectRef, CreateNewMovieProjectVariables } from '@dataconnect/generated';

// The `CreateNewMovieProject` mutation requires an argument of type `CreateNewMovieProjectVariables`:
const createNewMovieProjectVars: CreateNewMovieProjectVariables = {
  title: ..., 
  userId: ..., 
  description: ..., // optional
  thumbnailUrl: ..., // optional
};

// Call the `createNewMovieProjectRef()` function to get a reference to the mutation.
const ref = createNewMovieProjectRef(createNewMovieProjectVars);
// Variables can be defined inline as well.
const ref = createNewMovieProjectRef({ title: ..., userId: ..., description: ..., thumbnailUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNewMovieProjectRef(dataConnect, createNewMovieProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.movieProject_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.movieProject_insert);
});
```

## AddProjectScene
You can execute the `AddProjectScene` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addProjectScene(vars: AddProjectSceneVariables): MutationPromise<AddProjectSceneData, AddProjectSceneVariables>;

interface AddProjectSceneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddProjectSceneVariables): MutationRef<AddProjectSceneData, AddProjectSceneVariables>;
}
export const addProjectSceneRef: AddProjectSceneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addProjectScene(dc: DataConnect, vars: AddProjectSceneVariables): MutationPromise<AddProjectSceneData, AddProjectSceneVariables>;

interface AddProjectSceneRef {
  ...
  (dc: DataConnect, vars: AddProjectSceneVariables): MutationRef<AddProjectSceneData, AddProjectSceneVariables>;
}
export const addProjectSceneRef: AddProjectSceneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addProjectSceneRef:
```typescript
const name = addProjectSceneRef.operationName;
console.log(name);
```

### Variables
The `AddProjectScene` mutation requires an argument of type `AddProjectSceneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `AddProjectScene` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddProjectSceneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddProjectSceneData {
  projectScene_insert: ProjectScene_Key;
}
```
### Using `AddProjectScene`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addProjectScene, AddProjectSceneVariables } from '@dataconnect/generated';

// The `AddProjectScene` mutation requires an argument of type `AddProjectSceneVariables`:
const addProjectSceneVars: AddProjectSceneVariables = {
  movieProjectId: ..., 
  sceneType: ..., 
  position: ..., 
  startTime: ..., // optional
  endTime: ..., // optional
  textOverlay: ..., // optional
  audioVolume: ..., // optional
  mediaAssetId: ..., // optional
};

// Call the `addProjectScene()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addProjectScene(addProjectSceneVars);
// Variables can be defined inline as well.
const { data } = await addProjectScene({ movieProjectId: ..., sceneType: ..., position: ..., startTime: ..., endTime: ..., textOverlay: ..., audioVolume: ..., mediaAssetId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addProjectScene(dataConnect, addProjectSceneVars);

console.log(data.projectScene_insert);

// Or, you can use the `Promise` API.
addProjectScene(addProjectSceneVars).then((response) => {
  const data = response.data;
  console.log(data.projectScene_insert);
});
```

### Using `AddProjectScene`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addProjectSceneRef, AddProjectSceneVariables } from '@dataconnect/generated';

// The `AddProjectScene` mutation requires an argument of type `AddProjectSceneVariables`:
const addProjectSceneVars: AddProjectSceneVariables = {
  movieProjectId: ..., 
  sceneType: ..., 
  position: ..., 
  startTime: ..., // optional
  endTime: ..., // optional
  textOverlay: ..., // optional
  audioVolume: ..., // optional
  mediaAssetId: ..., // optional
};

// Call the `addProjectSceneRef()` function to get a reference to the mutation.
const ref = addProjectSceneRef(addProjectSceneVars);
// Variables can be defined inline as well.
const ref = addProjectSceneRef({ movieProjectId: ..., sceneType: ..., position: ..., startTime: ..., endTime: ..., textOverlay: ..., audioVolume: ..., mediaAssetId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addProjectSceneRef(dataConnect, addProjectSceneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectScene_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectScene_insert);
});
```

