makeLesson("S129", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -145,
        60
      ],
      [
        "set",
        "Ong vào",
        0
      ],
      [
        "set",
        "Lớp",
        0
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -145,
        -60
      ],
      [
        "set",
        "Bướm vào",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "goMouse",
            "_mouse_"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "pos"
          ],
          0
        ],
        [
          [
            "set",
            "Ong vào",
            1
          ]
        ],
        [
          [
            "set",
            "Ong vào",
            0
          ]
        ]
      ],
      [
        "send",
        "Đếm"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "goMouse",
            "_mouse_"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "pos"
          ],
          0
        ],
        [
          [
            "set",
            "Bướm vào",
            1
          ]
        ],
        [
          [
            "set",
            "Bướm vào",
            0
          ]
        ]
      ],
      [
        "send",
        "Đếm"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đếm"
      ],
      [
        "set",
        "Lớp",
        [
          "+",
          [
            "var",
            "Ong vào"
          ],
          [
            "var",
            "Bướm vào"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Lớp"
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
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
        "clear"
      ],
      [
        "go",
        0,
        -150
      ],
      [
        "down"
      ],
      [
        "go",
        0,
        150
      ],
      [
        "up"
      ],
      [
        "go",
        135,
        0
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [
    "Ong vào",
    "Bướm vào",
    "Lớp"
  ],
  "lists": {},
  "hiddenVars": [
    "Ong vào",
    "Bướm vào"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "pos"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ong vào": 1,
    "Bướm vào": 0,
    "Lớp": 1,
    "x": 120,
    "thirdWear": 2
  },
  "hint": "Vườn hẹp:Đổi ngưỡng x>0 thành x>50.",
  "positions": [
    [
      -145,
      60
    ],
    [
      -145,
      -60
    ],
    [
      135,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    27,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ và kéo Ong, Bướm từ bên trái sang vườn hoa phía phải đường dọc (x>0). Mỗi bạn ở vườn thêm một lớp tín hiệu hình; kéo một bạn ra thì bỏ lớp của bạn ấy. Thả ở đúng vị trí, không đếm hai lần. Khi cả hai rời, Lớp=0. Không cần loa.",
    "call": "Vườn yên khi bạn cuối rời",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                60
              ],
              [
                -70,
                60
              ],
              [
                60,
                60
              ],
              [
                120,
                60
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Ong vào": 1,
          "Bướm vào": 0,
          "Lớp": 1,
          "x": 120,
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                60
              ],
              [
                -70,
                60
              ],
              [
                120,
                60
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                -145,
                -60
              ],
              [
                -60,
                -60
              ],
              [
                120,
                -60
              ]
            ],
            "startActor": 1
          }
        ],
        "expect": {
          "Ong vào": 1,
          "Bướm vào": 1,
          "Lớp": 2,
          "other": 120,
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                60
              ],
              [
                -50,
                60
              ],
              [
                120,
                60
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                120,
                60
              ],
              [
                0,
                60
              ],
              [
                -145,
                60
              ]
            ],
            "startActor": 0
          }
        ],
        "expect": {
          "Lớp": 0,
          "x": -145,
          "thirdWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -145,
                -60
              ],
              [
                -80,
                -60
              ],
              [
                100,
                -60
              ]
            ],
            "startActor": 1
          }
        ],
        "expect": {
          "Lớp": 1,
          "Bướm vào": 1,
          "other": 100
        }
      }
    ]
  },
  "pen": true
});
