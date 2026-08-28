package com.soluvis.bake.core;

public class ZMain {

	public static void main(String[] args) {
		String profile = "asdfasdf\\+asdf";
		String arr[] = profile.split("\\+") ;
		System.out.println(profile);
		System.out.println(arr[0]);
		System.out.println(arr[1]);
		
	}

}
