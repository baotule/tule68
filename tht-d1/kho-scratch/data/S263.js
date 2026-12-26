makeLesson("S263", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "go",
            [
              "mx"
            ],
            [
              "my"
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "<",
              [
                "distance",
                "Bướm"
              ],
              22
            ],
            [
              [
                "wear",
                "Hai"
              ],
              [
                "show"
              ]
            ],
            [
              [
                "wear",
                "Một"
              ],
              [
                "hide"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        1,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "distance",
          "Bướm"
        ],
        22
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdVisible": 1,
    "thirdWear": 2,
    "other": 35,
    "otherY": -20
  },
  "hint": "Đổi độ nhạy:Thử ngưỡng 16.",
  "positions": [
    [
      0,
      -20
    ],
    [
      100,
      -20
    ],
    [
      30,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    28
  ],
  "layers": [
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Di chuyển chuột: Bướm theo chuột. Khi tâm Bướm sát điểm cánh phải Ong dưới 22 bước, Hoa đổi màu và hiện ở vị trí cánh Ong. Rời ra, dấu màu biến mất.",
    "call": "Dấu màu nằm trên phần gặp nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              35,
              -20
            ]
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "thirdVisible": 1,
          "thirdWear": 2,
          "other": 35,
          "otherY": -20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              100,
              -20
            ]
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "thirdVisible": 0,
          "other": 100
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              35,
              -20
            ]
          },
          {
            "delay": 0.5
          },
          {
            "mouse": [
              100,
              80
            ]
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "thirdVisible": 0,
          "other": 100,
          "otherY": 80
        }
      }
    ]
  }
});
