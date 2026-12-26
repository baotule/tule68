makeLesson("S163", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        -95
      ],
      [
        "clear"
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "pressed"
            ],
            [
              [
                "down"
              ],
              [
                "go",
                [
                  "pos"
                ],
                [
                  "my"
                ]
              ]
            ],
            [
              [
                "up"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "say",
        "Kéo lên!"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        5,
        1,
        0,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "mx"
        ],
        [
          "my"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 0,
    "y": 95,
    "penLength": 190,
    "minY": -95,
    "maxX": 0
  },
  "hint": "Cột thấp hơn:Kéo dừng ở y=40.",
  "positions": [
    [
      0,
      -95
    ],
    [
      -170,
      -80
    ],
    [
      14,
      127.2
    ]
  ],
  "upright": true,
  "sizes": [
    15,
    27,
    70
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
    "guide": "Chân cột nằm ngay dưới cờ tại x=0. Đặt chuột ở chân cột, giữ và kéo thẳng lên tới gốc cờ. Bút chỉ đổi y nên nét đứng kể cả khi tay hơi lệch ngang; thả chuột thì nhấc bút. Cờ xanh xóa.",
    "call": "Cờ đứng trên đường vừa vẽ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -95
              ],
              [
                10,
                0
              ],
              [
                25,
                55
              ],
              [
                25,
                95
              ]
            ]
          }
        ],
        "expect": {
          "x": 0,
          "y": 95,
          "penLength": 190,
          "minY": -95,
          "maxX": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -95
              ],
              [
                0,
                -40
              ],
              [
                0,
                20
              ]
            ]
          }
        ],
        "expect": {
          "x": 0,
          "y": 20,
          "penLength": 115,
          "minY": -95,
          "maxX": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          }
        ],
        "expect": {
          "x": 0,
          "y": -95,
          "lines": 0
        }
      }
    ]
  },
  "pen": true
});
