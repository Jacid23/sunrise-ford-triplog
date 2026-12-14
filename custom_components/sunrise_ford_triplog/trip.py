"""
Sunrise Ford Triplog

Trip model.
"""

from __future__ import annotations

from datetime import datetime
from homeassistant.util import dt as dt_util
from typing import Any

from .const import GENERATOR, VERSION, TRIP_SCHEMA_VERSION
from .utils import optional_float
from .vehicle_timing import elapsed


class Trip:
    def __init__(self, **data):
        self.schema=data.get("schema",TRIP_SCHEMA_VERSION)
        self.trip_id=data.get("trip_id")
        self.created=data.get("created")
        self.start_time=data.get("start_time")
        self.end_time=data.get("end_time")
        self.start_odometer=data.get("start_odometer")
        self.end_odometer=data.get("end_odometer")
        self.start_latitude=data.get("start_latitude")
        self.start_longitude=data.get("start_longitude")
        self.end_latitude=data.get("end_latitude")
        self.end_longitude=data.get("end_longitude")
        self.start_address=data.get("start_address")
        self.end_address=data.get("end_address")
        self.distance_km=data.get("distance_km")
        self.duration_seconds=data.get("duration_seconds")
        self.average_speed_kmh=data.get("average_speed_kmh")
        self.notes=data.get("notes")
        self.tags=data.get("tags",[])
        self.timing = dict(data.get("timing") or {})

    def start(self, odometer=None, latitude=None, longitude=None, address=None, *, at=None):
        now = at or dt_util.now()
        self.trip_id=now.strftime("%Y%m%dT%H%M%S")
        self.created = now.isoformat()
        self.start_time=now.isoformat()
        self.start_odometer=optional_float(odometer)
        self.start_latitude=latitude
        self.start_longitude=longitude
        self.start_address=address

    def finish(self, odometer=None, latitude=None, longitude=None, address=None, end_time=None):
        now = end_time or dt_util.now()
        self.end_time=now.isoformat()
        self.end_odometer=optional_float(odometer)
        self.end_latitude=latitude
        self.end_longitude=longitude
        self.end_address=address
        self._calculate_values()

    def _calculate_values(self):
        if self.start_time and self.end_time:
            s=datetime.fromisoformat(self.start_time.replace("Z","+00:00"))
            e=datetime.fromisoformat(self.end_time.replace("Z","+00:00"))
            self.duration_seconds=elapsed(s,e,self.timing)
        if self.start_odometer is not None and self.end_odometer is not None:
            self.distance_km=round(self.end_odometer-self.start_odometer,1)
        if self.distance_km and self.duration_seconds:
            h=self.duration_seconds/3600
            if h>0:
                self.average_speed_kmh=round(self.distance_km/h,1)

    def to_dict(self)->dict[str,Any]:
        return {
            "schema":self.schema,
            "trip_id":self.trip_id,
            "created":self.created,
            "start_time":self.start_time,
            "end_time":self.end_time,
            "start_odometer":self.start_odometer,
            "end_odometer":self.end_odometer,
            "start_latitude":self.start_latitude,
            "start_longitude":self.start_longitude,
            "end_latitude":self.end_latitude,
            "end_longitude":self.end_longitude,
            "start_address":self.start_address,
            "end_address":self.end_address,
            "distance_km":self.distance_km,
            "duration_seconds":self.duration_seconds,
            "average_speed_kmh":self.average_speed_kmh,
            "notes":self.notes,
            "tags":self.tags,
            **({"timing": dict(self.timing)} if self.timing else {}),
            "generator": GENERATOR,
            "version": VERSION
        }

    @classmethod
    def from_dict(cls, data):
        known = {
            "schema", "trip_id", "created", "start_time", "end_time",
            "start_odometer", "end_odometer", "start_latitude",
            "start_longitude", "end_latitude", "end_longitude",
            "start_address", "end_address", "distance_km",
            "duration_seconds", "average_speed_kmh", "notes", "tags",
            "timing",
        }
        return cls(**{key: value for key, value in dict(data).items() if key in known})
