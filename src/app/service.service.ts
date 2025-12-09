import { Injectable } from '@angular/core';
// import { CommonService } from '../common.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(
    private common: CommonService,
    private http: HttpClient,
  ) { }

  login(data: any) {
    const url = `${environment.url}login`;
    return this.http.post(url, data);
  }

  signUp(data: any) {
    const url = `${environment.url}signUp`;
    return this.http.post(url, data);
  }

  sendOTP(data: any) {
    const url = `${environment.url}sendOTP`;
    return this.http.post(url, data);
  }

  forgottpassword(data: any) {
    const url = `${environment.url}/auth/forgottpassword`;
    return this.http.post(url, data);
  }

  verifyOtp(data: any) {
    const url = `${environment.url}verifyOTP`;
    return this.http.post(url, data);
  }

  changePassword(data: any) {
    const url = `${environment.url}changePassword`;
    return this.http.post(url, data);
  }
  getalldata(type: any) {
    const url = `${environment.url}getallservice?type=${type}`;
    return this.http.get(url);
  }

  getnews() {
    const url = `${environment.url}getallnews`;
    return this.http.get(url);
  }

  getServiceById(id: any) {
    const url = `${environment.url}getservice/${id}`;
    return this.http.get(url);
  }

  getServiceByuser(data: any) {
    const url = `getservicerequetbyuser`;
    return this.common.post(url, data);
  }

  updatepayment(id: any, data: any) {
    const url = `updateservicerequest/${id}`;
    return this.common.put(url, data);
  }


  getallPoll() {
    const url = `${environment.url}getallpoll`;
    return this.http.get(url);
  }
  updatepolldata(data: any, id: any) {
    const url = `/updatepolldata/${id}`;
    return this.common.put(url, data);
  }

  profileChangePassword(data: any) {
    const url = `profile/changePassword`;
    return this.common.post(url, data);
  }

  updateProfile(data: any) {
    const url = `updateProfile`;
    return this.common.post(url, data);
  }

  // getUsers() {
  //   const url = `getUsers`;
  //   return this.common.get(url,);
  // }

  getSubject() {
    const url = `get-subject`;
    return this.common.get(url,);
  }

  getchapterbymultisubject(data: any) {
    const url = `getchapterbymultisubject`;
    return this.common.post(url, data);
  }

  getQuizzByTopic(id: any) {
    const url = `getquizzbytopic/${id}`;
    return this.common.get(url,);
  }



  getProfile() {
    const url = `getProfile`;
    return this.common.get(url,);
  }

  quizzans(data: any) {
    const url = `quizzans`;
    return this.common.post(url, data);
  }

  getChapterById(id: any) {
    const url = `chapter/${id}`;
    return this.common.get(url,);
  }

  createQuizzByUser(data: any) {
    const url = `createquizzbyuser`;
    return this.common.post(url, data);
  }

  getMyUserQuizz(id: any) {
    const url = `getMyUserQuizz/${id}`;
    return this.common.get(url,);
  }

  getMyQuizz() {
    const url = `getmyquizz`;
    return this.common.get(url,);
  }

  sendOTPForSignUp(data: any) {
    const url = `${environment.url}sendOTPForSignUp`;
    return this.http.post(url, data);
  }

  privacyPolicy() {
    const url = 'privacy';
    return this.common.get(url);
  }

  termsAndConditions() {
    const url = 'content';
    return this.common.get(url);
  }

  getFaq() {
    const url = `faq`;
    return this.common.get(url,);
  }

  getMyQuizzId(id: any) {
    const url = `getmyquizz/${id}`;
    return this.common.get(url,);
  }

  deleteMyQuiz(id: any) {
    const url = `deletemyquiz/${id}`;
    return this.common.delete(url,);
  }

  createSupport(data: any) {
    const url = `create-support`;
    return this.common.post(url, data);
  }

  // getFaq() {
  //   const url = `faq`;
  //   return this.common.get(url,);
  // }

  deleteAccount() {
    const url = `deleteaccount`;
    return this.common.delete(url);
  }

  getStaticData() {
    const url = `getstaticdata`;
    return this.common.get(url,);
  }

  fileupload(data: any) {
    const url = `user/fileupload`;
    return this.common.post(url, data);
  }

  postOfflineEarn(data: any) {
    const url = `postOfflineEarn`;
    return this.common.post(url, data);
  }

  getOfflineEarnByUser() {
    const url = `getOfflineEarnByUser`;
    return this.common.get(url,);
  }

  updateOfflineEarn(data: any) {
    const url = `updateOfflineEarn/${data?._id}`;
    return this.common.put(url, data);
  }

  whatsappCreate() {
    const url = `whatsapp/create`;
    return this.common.get(url,);
  }
}
