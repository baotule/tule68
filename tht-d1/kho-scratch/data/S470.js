makeLesson("S470", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "set",
        "Cải thiện",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "reset"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "go",
        -140,
        0
      ],
      [
        "glide",
        0.3,
        140,
        0
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Trước"
          ],
          0
        ],
        [
          [
            "set",
            "Trước",
            [
              "timer"
            ]
          ]
        ],
        [
          [
            "set",
            "Cải thiện",
            [
              "-",
              [
                "var",
                "Trước"
              ],
              [
                "timer"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trước",
    "Cải thiện"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        0.3,
        100,
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 140,
    "timeSign": 1,
    "firstRecorded": 1
  },
  "hint": "Lượt ba:Thêm biến giữ kỷ lục.",
  "positions": [
    [
      -140,
      0
    ],
    [
      0,
      -125
    ],
    [
      140,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    27,
    90
  ],
  "layers": [
    4,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để bắt đầu đo, chờ khoảng thời gian tùy chọn rồi bấm Thỏ chạy đến đích. Bấm Đồng hồ để đo lại từ 0, rồi bấm Thỏ cho lượt hai. Trước giữ thời gian lượt đầu (giây), Cải thiện = Trước − thời gian lượt sau; dương nghĩa lượt sau nhanh hơn. Cờ xanh xóa hai mốc.",
    "call": "Báo lần nhanh hơn và số giây cải thiện",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          },
          {
            "delay": 0.25
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "x": 140,
          "timeSign": 1,
          "firstRecorded": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.25
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 1
          },
          {
            "delay": 1.1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "x": 140,
          "timeSign": -1,
          "firstRecorded": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.4
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "x": 140,
          "Cải thiện": 0,
          "firstRecorded": 1
        }
      }
    ]
  }
});
