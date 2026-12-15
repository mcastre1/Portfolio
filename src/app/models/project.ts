export interface Project {
    title: string;
    images: string[];
    subTitle: string;
    frameworks: string;
    languages: {
        name:string;
        percentage:number;
        color:string;
    }[];
}