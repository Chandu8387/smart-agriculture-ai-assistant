from django.urls import path

from . import views

urlpatterns = [
    	path("index.html/", views.index, name="index"),
        path("Upload.html/", views.Upload, name="Upload"),
        path("UploadAction/", views.UploadAction, name="UploadAction"),	
		path("Record/", views.Record, name="Record"),	
		path("ChatData/", views.ChatData, name="ChatData"),
		#path("record/", views.record, name="record"),
        path('AIChat',views.AIChat,name="AIChat"),
        path('AskAI',views.AskAI,name="AskAI"),
        path("weather/", views.weather, name="weather"),
       # path("government-schemes/",views.government_schemes,name="government_schemes")
        path("government_schemes/",views.government_schemes,name="government_schemes"),
        path('profit_guide/', views.profit_guide, name='profit_guide'),
]