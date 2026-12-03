// Dummy type for images to prevent typescript errors
declare module '*.png' {
    const value: any;
    export default value;
}
